import {IncomingMessage, ServerResponse} from "http";
import {servicesEpisodes} from "../services/list-episodes-services";
export const getListEpisodes = async (
    req: IncomingMessage,
    res: ServerResponse
) => {
    const content = await servicesEpisodes();
    res.writeHead(200, {'Content-Type': 'application/json'});
    res.end(JSON.stringify(content));
        
};

export const getFilterEpisodes = async (
    req: IncomingMessage,
    res: ServerResponse
) => {

    const content: FilterPodcastModel = await servicesFilterEpisodes(req.url);

    res.writeHead(200, {'Content-Type': 'application/json'});
    res.end(JSON.stringify(content.body));
};