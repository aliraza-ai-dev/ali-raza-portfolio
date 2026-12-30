"""Quote evaluation in integer halalas. All vendors are fictional."""
from risk import advisory
from sklearn.feature_extraction.text import TfidfVectorizer

CATALOG = {
    'Filters': ('hydraulic return filter 10 micron oil cartridge فلتر زيت', 125),
    'Gloves': ('nitrile protective gloves box blue قفازات', 34),
    'Bearings': ('sealed ball bearing 6204 gearbox محمل', 69),
    'Cables': ('ethernet patch cable cat6 network كيبل', 19),
}
VENDORS = [
    ('Sidr Industrial', 94, 6, 110, 500, 92),
    ('Harbor Supply', 105, 2, 60, 250, 98),
    ('Copperline', 89, 9, 190, 1200, 81),
    ('Dune Parts', 100, 4, 0, 800, 95),
]


def route(state):
    if set(state) != {'request', 'units', 'days', 'budget'} or not isinstance(state['request'], str) or len(state['request']) > 300:
        raise ValueError('Provide one description up to 300 characters, units, days and budget.')
    text = state['request'].strip().lower()
    docs = [k.lower() + ' ' + v[0] for k, v in CATALOG.items()]
    # Fit vocabulary on catalog only.
    encoder = TfidfVectorizer(analyzer='char_wb', ngram_range=(3, 5))
    matrix = encoder.fit_transform(docs)
    scores = (matrix @ encoder.transform([text]).T).toarray().ravel()
    i = int(scores.argmax())
    if scores[i] < .18 or sorted(scores)[-2] > scores[i] - .10:
        raise ValueError('Ambiguous request. Specify one item: filters, gloves, bearings or cables.')
    return dict(state, item=list(CATALOG)[i], similarity=round(float(scores[i]), 3))


def quote(state):
    if any(type(state[k]) is not int for k in ("units", "days", "budget")):
        raise ValueError("Enter whole numbers for quantity, deadline and budget.")
    units, days = int(state['units']), int(state['days'])
    budget = int(state['budget'])
    if not (1 <= units <= 1200 and 1 <= days <= 90 and 1 <= budget <= 1000000):
        raise ValueError('Check quantity, deadline and budget.')
    rows = []
    for vendor, pct, lead, freight, stock, reliability in VENDORS:
        cost = CATALOG[state['item']][1] * pct * units + freight * 100
        reasons = [label for cond, label in [(lead > days, 'Late'), (stock < units, 'Stock'),
                   (cost > budget * 100, 'Budget'), (reliability < 85, 'Reliability')] if cond]
        rows.append(dict(vendor=vendor, sar=cost/100, lead=lead, score=reliability, reasons=reasons, **advisory(reliability, lead, units, stock)))
    return dict(state, quotes=sorted(rows, key=lambda r: (bool(r['reasons']), r['sar'], -r['score'])))


def decide(state):
    best = state['quotes'][0]
    return dict(state, decision='Hold' if best['reasons'] else 'Review',
                supplier=None if best['reasons'] else best['vendor'])


def run(payload):
    return decide(quote(route(payload)))


def graph_run(payload):
    """Optional graph runner for the same deterministic tools."""
    from langgraph.graph import StateGraph, START, END
    graph = StateGraph(dict)
    for f in (route, quote, decide):
        graph.add_node(f.__name__, f)
    for a, b in zip([START, 'route', 'quote', 'decide'], ['route', 'quote', 'decide', END]):
        graph.add_edge(a, b)
    return graph.compile().invoke(payload)


example = dict(request='10 micron hydraulic filter', units=120, days=5, budget=17000)
