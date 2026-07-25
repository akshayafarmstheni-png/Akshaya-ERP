const axios = require("axios");
const { getAccessToken } = require("../config/zoho");

module.exports = function (moduleName, fields) {

    const BASE_URL = `${process.env.API_DOMAIN}/crm/v8/${moduleName}`;

    async function request(method, url, data = null, params = {}) {

        const token = await getAccessToken();

        return axios({
            method,
            url,
            data,
            params,
            headers: {
                Authorization: `Zoho-oauthtoken ${token}`
            }
        });

    }

    return {

        async getAll() {

            const response = await request(
                "GET",
                BASE_URL,
                null,
                {
                    fields
                }
            );

            return response.data.data;

        },

        async getById(id) {

            const response = await request(
                "GET",
                `${BASE_URL}/${id}`
            );

            return response.data.data;

        },

        async create(body) {

            const response = await request(
                "POST",
                BASE_URL,
                {
                    data: [body]
                }
            );

            return response.data;

        },

        async update(id, body) {

            const response = await request(
                "PUT",
                `${BASE_URL}/${id}`,
                {
                    data: [body]
                }
            );

            return response.data;

        },

        async remove(id) {

            const response = await request(
                "DELETE",
                `${BASE_URL}/${id}`
            );

            return response.data;

        },

        async search(criteria) {

            const response = await request(
                "GET",
                `${BASE_URL}/search`,
                null,
                {
                    criteria
                }
            );

            return response.data.data;

        }

    };

};