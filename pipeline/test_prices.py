import json,gzip,os,prices as P
cat=json.load(open(os.path.join(P.HERE,'catalog.json'),encoding='utf-8'))['items']
def x(rows,tag='Item',nm='ItemName',enc='utf-8'):
    b=''.join(f"<{tag}><ItemCode>{i}</ItemCode><{nm}>{n}</{nm}><UnitQty>{u}</UnitQty><Quantity>{q}</Quantity><bIsWeighted>{w}</bIsWeighted><ItemPrice>{p}</ItemPrice></{tag}>" for i,(n,u,q,w,p) in enumerate(rows,1))
    return f'<?xml version="1.0" encoding="{enc}"?><Root><ChainId>1</ChainId><Items>{b}</Items></Root>'.encode(enc)
R=[("עגבניה","קילוגרם",1,1,6.9),("עגבניות שרי אדום","קילוגרם",1,1,3.0),("רסק עגבניות 22% 260 גרם","גרם",260,0,5.2),("עגבניות מרוסקות 800 גרם","גרם",800,0,7.9),
("חלב טרי 3% 1 ליטר קרטון","ליטר",1,0,7.1),("חלב סויה 1 ליטר","ליטר",1,0,5.0),("ביצים L 12 יח'","יחידות",12,0,13.2),("ביצת שוקולד הפתעה","יחידה",1,0,4.9),
("חזה עוף טרי","קילוגרם",1,1,34.9),("חזה עוף מעושן פרוס 200 גרם","גרם",200,0,9.9),("פסטה פנה 500 גרם","גרם",500,0,4.5),("רוטב לפסטה 500 גרם","גרם",500,0,3.0),
("אורז פרסי 1 ק\"ג","קילוגרם",1,0,7.9),("פריכיות אורז 100 גרם","גרם",100,0,1.0),("פטרוזיליה","יחידה",1,0,3.9),("פיתות 10 יח","יחידות",10,0,11.9),("שמן זית כתית 750 מ\"ל","מיליליטר",750,0,31.9),
("חמאה 200 גרם","גרם",200,0,11.0),("בצל יבש","קילוגרם",1,1,0.1),("טחינה גולמית 500 גרם","גרם",500,0,15.9),("טחינה מוכנה 500 גרם","גרם",500,0,6.9),("מלח שולחן 1 קג","ק\"ג",1,0,2.4),("סלמון מעושן 100 גרם","גרם",100,0,9)]
for kw in ({},{'nm':'ItemNm','tag':'Product'},{'enc':'utf-16'},{'enc':'iso-8859-8'}):
    g=P.match(cat,P.merge_branches([gzip.compress(x(R,**kw))]))
    assert g['tomato']['p']==6.9 and g['tomato']['w'],g.get('tomato')
    assert g['tomatopaste']['p']==5.2 and g['crushedtomato']['p']==7.9
    assert g['milk']['s']==1000 and g['milk']['p']==7.1
    assert g['egg']['s']==12 and g['egg']['p']==13.2
    assert g['chickenbreast']['p']==34.9 and g['pasta']['p']==4.5 and g['rice']['s']==1000 and g['rice']['p']==7.9
    assert g['parsley']['s']==1 and g['pita']['s']==10 and g['oliveoil']['s']==750 and g['butter']['s']==200 and g['salt']['s']==1000,g
    assert g['tahini']['p']==15.9
    assert 'onion' not in g,'מחיר שגוי של 10 אגורות חייב להידחות'
    assert 'salmon' not in g
m=P.merge_branches([x(R[:1]),x([("עגבניה","קילוגרם",1,1,8.9)]),x([("עגבניה","קילוגרם",1,1,7.5)]),b'<broken'])
assert m[0]['price']==7.5
s='<Root><Store><StoreID>1</StoreID><City>חולון</City></Store><Store><StoreID>2</StoreID><City>חולון</City></Store></Root>'.encode()
assert P.cities([s])=={'חולון':2}
print('pipeline tests ok,',len(g),'matched')
