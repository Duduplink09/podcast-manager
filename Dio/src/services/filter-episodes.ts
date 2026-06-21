import {FilterPodCastModel} from "../models/filter-podcast model";
import {repositoryPodcasts} from "../repositores/podcasts-repository";


export const servicesFilterEpisodes = async (
    podcastName: string | undefined
): Promise<FilterPodcastModel> => {

//return interface
    let responseFormat = FilterPodcastModel = {
        statusCode: 0,
        body: [],
    };
    
    //buscando data
    const queryString = podcastName?.split("?p")[1] ?? ;
     const data = await repositoryPodcasts(queryString);
//veryfing if there's content
responseFormat.statusCode = data.length !== 0 ? StatusCodes.OK : StatusCodes.NoContent;


    return responseFormat;
};
