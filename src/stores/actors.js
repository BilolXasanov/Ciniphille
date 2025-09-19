import axios from "axios";
import {defineStore} from "pinia";
import {apiKey} from "@/apiUrl.js";

export const useActors = defineStore('actors', {
    state: () => ({
        url: 'https://api.themoviedb.org/3/',
        actorsMovie: null,
        actorsTv: null
    }),
    actions: {
        async getActors({type, id}) {
            try {
                let res = await axios.get(`${this.url}${type}/${id}/credits?api_key=${apiKey}&language=en-US`)
                if(type == 'movie') {
                    this.actorsMovie = res.data.cast
                } else if (type == 'tv') {
                    this.actorsTv = res.data.cast
                }
            } catch (error) {
                console.error("Aktiyorlar xaqida ma'lumotlarni olishda xatolik yuz berdi.." + error);
            }
        }
    }
});
