import json
from lexical import Index, csv, Counter

QUESTIONS = {
 'Renewal Term':['Does this agreement renew automatically?', 'How long is the renewal term?', 'Can we extend the initial period?'],
 'Anti-Assignment':['Can we assign rights without consent?', 'Can we transfer obligations to another company?', 'Does assignment require prior written approval?'],
 'Insurance':['What insurance coverage is required?', 'Who must maintain liability policies?', 'What are the minimum limits per occurrence?'],
 'Cap On Liability':['Is there a cap on liability?', 'What is the maximum aggregate amount of damages?', 'Is recovery limited to fees paid?'],
 'Termination For Convenience':['Who may terminate without cause?', 'Can we end this agreement at any time?', 'How much notice is required for termination?'],
 'Audit Rights':['Who can audit the records?', 'Can we inspect books and accounts?', 'Who may examine financial statements?']}


def benchmark(index, method):
    ranks = []
    for source, ids in index.docs.items():
        labels = sorted({index.rows[i]['topic'] for i in ids})
        if len(labels) < 4:
            continue
        for topic in labels:
            for q in QUESTIONS[topic]:
                hits = index.rank(source, q, method)
                rank = next((k for k, (_, i) in enumerate(hits,1)
                             if index.rows[i]['topic'] == topic), 0)
                ranks.append((source, topic, q, rank))
    n = len(ranks)
    return dict(contracts=len(set(r[0] for r in ranks)), trials=n,
                top1=sum(r[-1]==1 for r in ranks),
                top3=sum(0<r[-1]<=3 for r in ranks),
                mrr=round(sum(1/r[-1] for r in ranks if r[-1])/n,4)), ranks


