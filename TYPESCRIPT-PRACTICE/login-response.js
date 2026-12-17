export async function login() {
    const res = await fetch("https://node-scamper.agiletechnologies.in/#/Auth/login");
    return res.json();
}
