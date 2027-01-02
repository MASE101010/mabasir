"""האם צריך לאסוף עכשיו? שלושה חלונות ביום לפי שעון ישראל. GitHub מאחר או מדלג על תזמונים,
לכן יש כמה ניסיונות בכל חלון, והראשון שמצליח סוגר אותו."""
import datetime as dt, json, sys
from zoneinfo import ZoneInfo
TZ = ZoneInfo('Asia/Jerusalem')
SLOTS = [(6, 30), (11, 40), (19, 30)]


def due(now, updated):
    now = now.astimezone(TZ)
    st = [now.replace(hour=h, minute=m, second=0, microsecond=0) for h, m in SLOTS]
    st = [s for s in st if s <= now]
    if not st:
        return False
    return updated is None or updated < st[-1]


if __name__ == '__main__':
    try:
        u = dt.datetime.fromisoformat(json.load(open(sys.argv[1]))['updated'])
    except Exception:
        u = None
    print('yes' if due(dt.datetime.now(dt.timezone.utc), u) else 'no')
