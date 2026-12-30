"""CSV runner for one product in a single store."""
import csv
import io
from datetime import date, timedelta
import numpy as np
from engine import report, forecast_series


def parse_sales(text):
    if not isinstance(text,str) or len(text)>50000:
        raise ValueError('Expected CSV text up to 50000 characters.')
    reader=csv.DictReader(io.StringIO(text.lstrip('\ufeff')),strict=True)
    if reader.fieldnames!=['date','units']:
        raise ValueError('Header must be date,units')
    dates, units=[], []
    for row in reader:
        if None in row or not row['date'] or not row['units']:
            raise ValueError('Use two columns with no missing values.')
        day=date.fromisoformat(row['date'])
        if day.isoformat()!=row['date'] or (dates and day-dates[-1]!=timedelta(days=1)):
            raise ValueError('Use consecutive ascending YYYY-MM-DD dates.')
        value=int(row['units'])
        if not row['units'].isascii() or not row['units'].isdigit() or not 0<=value<=10**8:
            raise ValueError('Use nonnegative integer sales up to 100000000.')
        dates.append(day)
        units.append(value)
    if len(units)!=365:
        raise ValueError('Supply exactly 365 days.')
    return np.array(units,dtype=float),(dates[-1]+timedelta(days=1)).isoformat()


def analyze_sales(text, stock, buffer):
    y, date_next=parse_sales(text)
    return dict(report(y,forecast_series(y),stock,buffer),forecast_date=date_next)


if __name__=='__main__':
    import argparse, json
    from pathlib import Path
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('file',type=Path)
    parser.add_argument('--stock',type=int,required=True)
    parser.add_argument('--buffer',type=float,default=10)
    args=parser.parse_args()
    print(json.dumps(analyze_sales(args.file.read_text(encoding='utf8'),args.stock,args.buffer),indent=2))
