
export const Base_Url = process.env.NEXT_PUBLIC_BASE_URL;
export const getApiHandlerData = async () => {
    const api_url = `https://jsonplaceholder.typicode.com/todos`;
    // const api_url = `https://activities-git-stage-sumanthvenkatas-projects.vercel.app/api/day10`;
    const response = await fetch(api_url, { cache: "no-store" });
    const result = await response.json();
    return result;

}
export const getApiHandlerData2 = async () => {
    const api_url = `${process.env.NEXT_PUBLIC_BASE_URL}/api/day10`;
    if (process?.env?.NEXT_PUBLIC_BASE_URL) {
        const response = await fetch(api_url, { cache: "no-store", next: { revalidate: 0 } });
        const result = await response.json();
        return { result, api_url };
    } else return { api_url, message: "No api url" }

}