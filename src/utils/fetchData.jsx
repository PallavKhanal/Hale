export const exerciseOptions = {
    
	method: 'GET',
	hostname: 'exercisedb.p.rapidapi.com',
	port: null,
	path: '/exercises/targetList',
	headers: {
		'x-rapidapi-key': '735e0c8b18msh8c09689cc747db2p134450jsnf7c39b57f89e',
		'x-rapidapi-host': 'exercisedb.p.rapidapi.com'

},

}

export const fetchData = async (url, options) =>{
    const response = await fetch(url, options);
    
    const data = await response.json();
    return data;
}