module.exports = {

    now() {

        return new Date();

    },

    format(date) {

        return new Date(date).toISOString();

    }

};