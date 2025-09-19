import axios from "axios";
import { apiKey } from "@/apiUrl.js";
import { defineStore } from "pinia"; /*pinia - ma'lumotlar ombori*/

export const useItemId = defineStore('itemId', {
    state: () => ({
        url: 'https://api.themoviedb.org/3/',
        movie: null,
        tv: null
    }),
    actions: {
        async getItemId({type, id}) {
            try {
                let res = await axios.get(`${this.url}${type}/${id}?api_key=${apiKey}&language=en-US`)
                if(type === 'movie') {
                    this.movie = res.data;
                } else if(type === 'tv') {
                    this.tv = res.data;
                }
            } catch (error) {
                console.error(" An error occurred while retrieving popular information " + error)
            }
        }
    },
});
