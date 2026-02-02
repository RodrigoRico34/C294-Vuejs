const App = Vue.createApp({
    data() {
        return {
            cart: 0,
            product: 'Voitures',
            description: 'Modèle 849 Testarossa de chez Ferrari',
            image: './assets/images/849_testarossa_white.jpg',
            url: 'https://www.ferrari.com/fr-FR/auto/849-testarossa',
            inventory: 15,
            onTry: true,
            caracteristics: ['moteur V8', '<2.3 sec 0-100 KM7H', '1050 cv'],
            variants: [
                {id: 2234, color: 'red', image: './assets/images/849_testarossa_red.jpg'},
                {id: 2235, color: 'white', image: './assets/images/849_testarossa_white.jpg'},
            ],
            models: ["Base pack", "Fiorano", "Racing"]
        }
    },

    methods: {
        addToCart() {
            this.cart += 1
        },
        changeImage (itemPath) {
            this.image = itemPath
        },
        removeFromCart() {
            if (this.cart > 0) {
                this.cart -= 1
            }
        }
    }
});
