const app = Vue.createApp({
    data(){
        return{
            nombre: '',
            telefono: '',
            categoria: '',
            contactos: [
                {nombre:'Luis', telefono:'4667789', categoria:'Familiar', mensajes:3, llamadas:2},
                {nombre:'Jazmin', telefono:'477777777', categoria:'Amistad', mensajes:4, llamadas:3}
            ]
        }
    },

    methods:{
        agregarContacto(){
            if(this.nombre && this.telefono && this.categoria){
                this.contactos.push({
                    nombre: this.nombre,
                    telefono: this.telefono,
                    categoria: this.categoria,
                    mensajes: 0,
                    llamadas: 0
                });

                this.nombre = '';
                this.telefono = '';
                this.categoria = '';
            }
        },

        eliminarContacto(index){
            this.contactos.splice(index, 1);
        }
    },

    computed:{
        totalContactos(){
            return this.contactos.length;
        },
        totalMensajes(){
            let total = 0;
            for (let c of this.contactos){
                total += c.mensajes;
            }
            return total;
        },
        totalLlamadas(){
            let total = 0;
            for (let c of this.contactos){
                total += c.llamadas;
            }
            return total;
        }
    }
});

app.mount('#app');