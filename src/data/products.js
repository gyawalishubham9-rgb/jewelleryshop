// DEMO DATA ONLY. Not real Aadi Panchadhatu stock or prices.
export const categories=[
['bridal','Bridal & Traditional Sets','Chokers, jhumka sets and maang tikka'],
['tilhari','Tilhari, Pote & Mangalsutra','Green, red and yellow pote'],
['necklaces','Chains & Necklaces','Chains, coins, pearls and malas'],
['bangles','Bangles & Bracelets','Chura, kalli and bracelets'],
['earrings','Rings & Earrings','Jhumkas, pearls and rings'],
['ceremonial','Ceremonial Accessories','Sindoor dani and gift combos']].map(([slug,name,text])=>({slug,name,text,image:`/images/${slug}.jpg`}));
// id|name|category|price|original|popularity
const rows=`1|Bridal Necklace Set|bridal|8500|9800|96
2|Kundan-style Choker|bridal|4200||81
3|Maang Tikka|bridal|1400|1700|62
4|Complete Wedding Set|bridal|12500||90
5|Green Pote with Tilhari|tilhari|2800|3200|99
6|Red Pote Mala|tilhari|950||70
7|Yellow Pote Mala|tilhari|900||55
8|Classic Mangalsutra|tilhari|2200||85
9|Gold-tone Rope Chain|necklaces|1800|2100|74
10|Coin Necklace|necklaces|3400||78
11|Pearl Necklace|necklaces|2600||65
12|Beaded Mala|necklaces|1200||48
13|Traditional Chura Set|bangles|3000|3600|88
14|Engraved Kalli Pair|bangles|2400||72
15|Stone-studded Bracelet|bangles|1900||51
16|Chain Bracelet|bangles|1100||44
17|Traditional Jhumka|earrings|1500|1800|94
18|Pearl Drop Earrings|earrings|1000||60
19|Statement Ring|earrings|850||57
20|Stackable Ring Set|earrings|1300||50
21|Sindoor Dani|ceremonial|1100||66
22|Jewellery Gift Combo|ceremonial|4500|5200|76`;
export const products=rows.split('\n').map(r=>{const[id,name,category,price,original,popularity]=r.split('|');return{
id:+id,name,category,price:+price,originalPrice:+original||null,popularity:+popularity,
description:`${name} in a traditional Nepali style. Demo listing: confirm material, size and finish with the store.`,
images:[1,2,3].map(n=>`/images/p${id}-${n}.jpg`),inStock:+id%9!==0,featured:[1,5,8,10,13,17,4,22].includes(+id),bestseller:+popularity>=85}});
export const npr=n=>`NPR ${n.toLocaleString('en-IN')}`;
export const DELIVERY=150;
