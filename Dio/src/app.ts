import * as http from 'http';

import {
    getListEpisodes,
    getFilterEpisodes
} from './controllers/podcasts-controller';
import { Routes } from './routes/routes';
import { HttpMethod } from "./utils/http-methods";


   export const app = async (request: http.IncomingMessage, response: http.ServerResponse) => {
        }

        //queryString yesyesyesyes
        const [baseUrl, queryString] = request.url?.split("?" ??["",""];
            console.log(baseUrl)

        if (request.method === "GET" && request.url === Routes.list) {
            await getListEpisodes(request, response);
        }

        if(req.method === "GET" && request.url === Routes.episode) {
            await getFilterEpisodes(request, response);
        }
);
