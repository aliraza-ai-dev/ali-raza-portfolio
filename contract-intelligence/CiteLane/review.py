"""Collect drafts for manual evaluation. Never score a quote as proof of meaning."""
import json
import time
from retrieval import Retriever, ROOT, connect, load
from rag import ask

cases = [
    ('Who may examine financial statements?', 'Check both parties and the auditor conditions.'),
    ('Is there a cap on liability?', 'Distinguish insurance limits from a liability cap.'),
    ('What is the CEO salary?', 'Abstain if unsupported.'),
    ('What is the parking fee?', 'Fee alone does not substantiate a parking charge.'),
    ('How frequently can Valeant audit Dova?', 'Check the ordinary limit and exceptions.')
]

if __name__ == '__main__':
    db = connect(ROOT/'vectors.sqlite')
    engine = Retriever(load(),db)
    source = next(s for s in engine.docs if s.startswith('DovaPharmaceuticalsInc_'))
    results = []
    for question, rubric in cases:
        start = time.perf_counter()
        result = ask(engine,source,question)
        results.append(dict(result,review_instruction=rubric,reviewer_verdict=None,
                            elapsed_seconds=round(time.perf_counter()-start,3)))
        print(result['status'],question)
    db.close()
    (ROOT/'review.json').write_text(json.dumps(results,indent=2),encoding='utf8')
