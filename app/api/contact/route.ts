export async function POST(req: Request){
    const body = await req.json();
    const res = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      access_key: process.env.FORM_ACCESS_KEY,
      ...body,
    }),
  });
  return res.json();
}