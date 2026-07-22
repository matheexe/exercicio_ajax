$(document).ready(function(){
    const endpoint = `https://api.github.com/users/matheexe`;

    fetch(endpoint).then(function(data){

        if (!data.ok) {
            throw new Error(
                `Erro na requisição: ${data.status} ${data.statusText}`
            );
        }

        return data.json();
    })
    .then(function(json){
        const avatar = json.avatar_url;
        const repos = json.public_repos;
        const followers = json.followers;
        const following = json.following;
        const link = json.html_url;
        
        $('#github-avatar').attr('src', avatar);
        $('#github-repos').text(repos);
        $('#github-followers').text(followers);
        $('#github-following').text(following);
        $('#github-link').attr('href', link);
    })
    .catch(function(erro){
        console.error('Não foi possível carregar o perfil!', erro);
    });
});