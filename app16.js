var name = "Global";
var obj = {
    name: "Object",
    method: function () {
        console.log(this.name);
        function inner() {
            console.log(this.name);
        }
        inner();
    },

};

obj.method();