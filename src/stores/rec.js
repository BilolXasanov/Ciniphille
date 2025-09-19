import axios from "axios";
import { apiKey } from "@/apiUrl.js";
import { defineStore } from "pinia"; /*pinia - ma'lumotlar ombori*/

export const useRec = defineStore('rec', {
    state: () => ({
        url: 'https://api.themoviedb.org/3/',
        recomMovie: null,
        recomTv: null
    }),
    actions: {
        async getRecom({type, id}) {
            try {
                let res = await axios.get(`${this.url}${type}/${id}/recommendations?api_key=${apiKey}&language=en-US`)
                if(type == 'movie') {
                    this.recomMovie = res.data.results
                } else if (type == 'tv') {
                    this.recomTv = res.data.results
                }
            } catch (error) {
                console.error(" An error occurred while retrieving popular information " + error)
            }
        }
    },
});
