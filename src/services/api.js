//BASE DA URL: https://api.themoviedb.org/3/
//URL DA API: /movie/now_playing?api_key=faca830b6b10ac4eb98c6d7af4847fde&language=pt-br

import axios from'axios';

const api = axios.create({
    baseURL:'https://api.themoviedb.org/3/'
});

export default api;