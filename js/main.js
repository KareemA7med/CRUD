var siteNameInput = document.getElementById('SiteName');
var siteUrlInput = document.getElementById('siteUrl');
var addBtn = document.getElementById('AddBtn');
var searchInput = document.getElementById('searchInput');
var inputs = document.getElementsByClassName('form-control');
var nameAlert = document.getElementById('nameAlert');
var urlAlert = document.getElementById('urlAlert');
var siteInfo = [];
var currentIndex = 0;

if (JSON.parse(localStorage.getItem('siteList')) != null)
{
    siteInfo = JSON.parse(localStorage.getItem('siteList'));
    displySite()
}

addBtn.onclick=function()
{
    if (addBtn.innerHTML == 'Submit')
    {
        addSite();
    }
    else
    {
        updateSite();
    }
    displySite();
    claerSite();
}

function addSite()
{
    var site =
    {
        name: siteNameInput.value,
        url: siteUrlInput.value,
    }
    siteInfo.push(site);
    localStorage.setItem('siteList', JSON.stringify(siteInfo));
}

function displySite()
{
    var cartona = '';
    for (i = 0; i < siteInfo.length;i++)
    {
        cartona +=`
        <tr>
        <td>${siteInfo[i].name}</td>
        <td><button onclick="deleteSite(${i})" class='btn btn-danger'>Delete</button></td>
        <td><button onclick="getSiteInfo(${i})" class='btn update text-white btn-warning'>Update</button></td>
        <td><a href="${siteInfo[i].url}" target="_blank"><button class='btn visit text-white btn-primary'>Visit</button></a></td>
        </tr>`
    }
    document.getElementById('tableBody').innerHTML = cartona;
}

function deleteSite(index)
{
    siteInfo.splice(index, 1)
    displySite();
    localStorage.setItem('siteList', JSON.stringify(siteInfo));
}

function getSiteInfo(index)
{
    currentIndex = index;
    var currentSite = siteInfo[index];
    siteNameInput.value = currentSite.name;
    siteUrlInput.value = currentSite.url;
    addBtn.innerHTML = 'update';
}

function updateSite()
{
    var site =
    {
        name: siteNameInput.value,
        url: siteUrlInput.value,
    }
    siteInfo[currentIndex] = site;
    localStorage.setItem('siteList', JSON.stringify(siteInfo));
    addBtn.innerHTML = 'submit';
}

function claerSite()
{
    for (i = 0; i < inputs.length; i++)
    {
        inputs[i].value = '';
    }
} 

searchInput.onkeyup = function ()
{
    var cartona = '';
    for (i = 0; i < siteInfo.length; i++)
    {
        if (siteInfo[i].name.toLowerCase().includes(searchInput.value.toLowerCase()))
        {
            cartona += `
            <tr>
            <td>${siteInfo[i].name}</td>
            <td><button onclick="deleteSite(${i})" class='btn btn-danger'>Delete</button></td>
            <td><button onclick="getSiteInfo(${i})" class='btn update text-white btn-warning'>Update</button></td>
            <td><a href="iii" target="_blank"><button class='btn visit text-white btn-primary'>Visit</button></a></td>
            </tr>`
        }
    }
    document.getElementById('tableBody').innerHTML = cartona;
}

siteNameInput.onkeyup = function()
{
    nameRejex = /^[A-Z][a-z]{4,10}$/
    if (nameRejex.test(siteNameInput.value))    //valid
    {
        addBtn.removeAttribute('disabled');
        siteNameInput.classList.add('is-valid');
        siteNameInput.classList.remove('is-invalid');
        nameAlert.classList.add('d-none');
    }
    else        //not valid
    {
        addBtn.disabled = 'true';
        siteNameInput.classList.add('is-invalid');
        siteNameInput.classList.remove('is-valid');
        nameAlert.classList.remove('d-none');
    }
}

siteUrlInput.onkeyup = function ()
{
    urlRejex = /^(https:)[//A-Za-z0-9]{4,}.com$/
    if (urlRejex.test(siteUrlInput.value))    //valid
    {
        addBtn.removeAttribute('disabled');
        siteUrlInput.classList.add('is-valid');
        siteUrlInput.classList.remove('is-invalid');
        urlAlert.classList.add('d-none');
    }
    else        //not valid
    {
        addBtn.disabled = 'true';
        siteUrlInput.classList.add('is-invalid');
        siteUrlInput.classList.remove('is-valid');
        urlAlert.classList.remove('d-none');
    }
}