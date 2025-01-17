export const getApiHandlerData = async () => {
    const api_url = `https://jsonplaceholder.typicode.com/todos`;
    // const api_url = `https://activities-git-stage-sumanthvenkatas-projects.vercel.app/api/day10`;
    const response = await fetch(api_url, { cache: "no-store" });
    const result = await response.json();
    return result;

}
export const getApiHandlerData2 = async () => {
    // const api_url = `https://jsonplaceholder.typicode.com/todos`;
    const api_url = `https://activities-git-stage-sumanthvenkatas-projects.vercel.app/api/day10`;
    const response = await fetch(api_url, { cache: "no-store" });
    const result = await response.json();
    return result;

}