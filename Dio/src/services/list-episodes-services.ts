import { repositoryPodcasts } from "../repositores/podcasts-repository";

export const serviceListEpisodes = () => {
    const data = await repositoryPodcasts();

    return data;
};