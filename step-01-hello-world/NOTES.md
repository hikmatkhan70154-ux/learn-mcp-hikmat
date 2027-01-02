https://learn-mcp-step-01.hikmatkan01.workers.dev/mcp

# Step 01 notes: Hello World

## Server kaise chalta hai

Saari commands `step-01-hello-world/` folder ke andar chalti hain.

- **Run:** pehli dafa `npm install`, phir `npm run dev`. Terminal jo local address dikhaye, us ke aakhir mein `/mcp` lagao.
- **Test:** `npm run typecheck` types check karta hai, aur `npm test` tests chalata hai (20 greet requests ek saath, aur `/mcp` ke ilawa raste par 404).
- **Deploy:** `npm run deploy` server ko Cloudflare par live karta hai. Yeh public URL hota hai.

## Reflection

- Kya seekha: MCP server banaya, jis mein do tools hain: greet (naam le kar salam) aur get_time (kisi timezone ka waqt) Pehle project scaffold kiya, dono tools likhe aur laptop par test kiye, jis mein 20 requests ek saath bhi bheji gayin. Phir mane naya Cloudflare account banaya aur server live deploy kiya deploy ke baad: maine live /mcp URL par test chalaya. Tools ki list mein greet aur get_time dono aaye, greet ne "Assalam-o-alaikum, Hikmat! Khush aamdeed." kaha, aur get_time ne Karachi ka waqt bataya:
- Kya mushkil laga aur kaise hal hua: Cloudflare account banana. email login ni horha ta bohat bar reset kiya fr login howa
- Aage khud kya seekhna hai: coding seekonga ar mcp server ka bady level par process seekonga
