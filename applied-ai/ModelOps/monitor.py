"""Local batch report. No predictions or data sent to external services."""
import argparse
import json
from pathlib import Path
import pandas as pd
from engine import monitor, run


def main():
    parser=argparse.ArgumentParser()
    parser.add_argument('--version',default='rf-5',choices=['rf-2','rf-5','rf-9'])
    parser.add_argument('--csv',type=Path)
    parser.add_argument('--floor',type=float,default=.9)
    parser.add_argument('--fail-on-hold',action='store_true')
    args=parser.parse_args()
    if args.csv and args.fail_on_hold:
        parser.error('The release policy requires the fixed labeled splits.')
    if args.csv:
        result=monitor(args.version,pd.read_csv(args.csv))
    else:
        result=run(dict(version=args.version,floor=args.floor))
    print(json.dumps(result,indent=2,allow_nan=False))
    if args.fail_on_hold and result['decision']=='Hold':
        raise SystemExit(2)


if __name__=='__main__':
    main()
