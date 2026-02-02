const App = Vue.createApp({
    data() {
        return {
            product : 'Voitures',
            description : 'Modèle 849 Testarossa de chez Ferrari',
            image : 'assets/images/849_testarossa_white.jpg',
            url : 'https://de.motor1.com/news/783659/ferrari-849-testarossa-interieur-detail/',
            inventory: 8,
            ontry: true,
            caracteristics:['moteur V8', '<2.3 sec 0-100 KM7H', '1050 cv'],
            variants : [
                {id:2234, color:'red'},
                {id:2235, color:'white'},
            ],
            models:['Base pack', 'Fiorano', 'Racing']
        }
    }
})