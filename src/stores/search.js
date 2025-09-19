import axios from "axios";
import { apiKey } from "@/apiUrl.js";
import { defineStore } from "pinia"; /*pinia - ma'lumotlar ombori*/

export const useSearch = defineStore('search', {
    state: () => ({
        url: 'https://api.themoviedb.org/3',
        result: null,
    }),
    actions: {
        async searching(text) {
            try {
                let response =
                    await axios.get(`${this.url}/search/multi?api_key=${apiKey}&language=en-US&query=${text}`)
                this.result = response.data.results
                ;
            } catch (error) {
                console.error("Error while retrieving upcoming movies: ", error.response || error);
            }
        },
    },
});
