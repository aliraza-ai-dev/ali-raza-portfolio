"""Character bigram nearest neighbour. Hints never populate invoice fields."""
EXAMPLES = {
    'Invoice': ['invoice no','invoice number','invoice ref','رقم الفاتورة','رقم فاتورة'],
    'Subtotal': ['subtotal','sub total','total before tax','المجموع الفرعي','المبلغ قبل الضريبة'],
    'VAT': ['vat','vat amount','value added tax','ضريبة القيمة المضافة','الضريبة'],
    'Total': ['total','grand total','total due','الإجمالي','المجموع النهائي']
}


def grams(text):
    s = '^' + ' '.join(text.lower().split()) + '$'
    return {s[i:i+2] for i in range(len(s)-1)}


def dice(a, b):
    return 2 * len(a & b) / (len(a) + len(b))


def suggest(label, threshold=.75):
    x = grams(label)
    scores = [(max(dice(x, grams(v)) for v in values), key)
              for key, values in EXAMPLES.items()]
    (best, field), (second, _) = sorted(scores, reverse=True)[:2]
    if best >= threshold and best - second >= .10:
        return {'field': field, 'similarity': round(best, 3)}
    return None
