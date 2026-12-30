"""Handwritten label probes, not OCR or invoice accuracy."""
from labels import suggest, EXAMPLES

validation = {
    'Invoice':['invoce no','رقم الفاتوره'],
    'Subtotal':['sub-total','المجموع الفرعى'],
    'VAT':['vat amont','ضريبه القيمة المضافة'],
    'Total':['grand totl','الاجمالى'],
    None:['total weight','payment date','tax rate','رقم الهاتف','vendor','discount','رقم الطلب','vat id']
}
test = {
    'Invoice':['invoice numbr','inv ref','رقم الفاتور','رقم الفاتوة'],
    'Subtotal':['sub totl','subtotal sar','المجموع الفرع','المبلغ قبل الضريبه'],
    'VAT':['value added tx','v a t','ضريبة القيمه المضافة','الضريبه'],
    'Total':['grandtotal','total dues','الإجمالى','المجموع النهائى'],
    None:['invoice date','total paid','order number','vat registration','reference',
          'ضريبة سابقة','اسم العميل','المجموع السابق']
}


def measure(cases, threshold):
    hits = errors = misses = abstained = 0
    mistakes = []
    for expected, labels in cases.items():
        for label in labels:
            got = (suggest(label, threshold) or {}).get('field')
            if got != expected:
                mistakes.append((label, expected, got))
            if got is None:
                if expected is None:
                    abstained += 1
                else:
                    misses += 1
            elif got == expected:
                hits += 1
            else:
                errors += 1
    return dict(threshold=threshold, hits=hits, errors=errors, misses=misses,
                correct_rejections=abstained, cost=errors*4+misses), mistakes


def experiment():
    groups = [set(sum(g.values(), [])) for g in (EXAMPLES, validation, test)]
    assert len(set.union(*groups)) == sum(map(len, groups))
    rows = [measure(validation, t)[0] for t in (.45,.55,.65,.75,.85)]
    for row in rows:
        print(row)
    chosen = min(rows, key=lambda r:(r['cost'], -r['threshold']))['threshold']
    print('Held out:', measure(test, chosen))


if __name__ == '__main__':
    experiment()
