fetch("http://44.192.76.37:3000/api/test")
.then(res => res.json())
.then(data => {
document.body.innerHTML += '<p>${data.message}</p>';
});
