async function fetchdata() {
    try {
        throw new Error("Failed");
    } catch(err) {
        console.log("Caught:- ", err.message)
    }

}

fetchdata();