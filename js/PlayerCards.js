const body = document.querySelector("#body")


const player_info_lst = [
    { name: "Lionel Messi", img: "messi", player_post: "F O R W A R D", ovr: "86", p_tag: "RW", other: "CAM ,RM", plus: "++", color: "green", nation: "Argantin", team: "InterMiami" },
    { name: "Cristiano Ronaldo", img: "Ronaldo", player_post: "F O R W A R D", ovr: "85", p_tag: "ST", other: "LW", plus: "++", color: "green", nation: "Portegal", team: "Alnasr" },
    { name: "Akram Afif", img: "Afif", player_post: "F O R W A R D", ovr: "78", p_tag: "ST", other: "LM , CAM", plus: "+", color: "gold", nation: "Qatar", team: "Alsad" },
    { name: "Manuel Akanji", img: "Akanji", player_post: "D E F E N D E R", ovr: "82", p_tag: "CB", other: "LB", plus: "++", color: "blue", nation: "Switzer", team: "ManchesterCity" },
    { name: "Nathan Ake", img: "Ake", player_post: "D E F E N D E R", ovr: "83", p_tag: "CB", other: "", plus: "++", color: "blue", nation: "Netherland", team: "ManchesterCity" },
    { name: "Jordi Alba", img: "Alba", player_post: "D E F E N D E R", ovr: "78", p_tag: "LB", other: "", plus: "++", color: "gold", nation: "Spain", team: "InterMiami" },
    { name: "Alisson Becker", img: "Alisson", player_post: "G O O L K E E P E R", ovr: "89", p_tag: "GK", other: "", plus: "++", color: "red", nation: "Brazil", team: "Liverpool" },
    { name: "Julian Alvarez", img: "Alvarez", player_post: "F O R W A R D", ovr: "87", p_tag: "ST", other: "SS , CAM", plus: "++", color: "red", nation: "Argantin", team: "ATM" },
    { name: "Ronald Araujo", img: "Araujo", player_post: "D E F E N D E R", ovr: "83", p_tag: "CB", other: "", plus: "++", color: "blue", nation: "urogoee", team: "Barcelona" },
    { name: "Alexander-Arnold", img: "Arnold", player_post: "D E F E N D E R", ovr: "86", p_tag: "RB", other: "", plus: "++", color: "green", nation: "England", team: "Liverpool" },
    { name: "Marco Asensio", img: "Asensio", player_post: "F O R W A R D", ovr: "80", p_tag: "RW", other: "RM , CAM", plus: "++", color: "blue", nation: "Spain", team: "Paris" },
    { name: "Emerick Aubameyang", img: "Aubameyang", player_post: "F O R W A R D", ovr: "81", p_tag: "ST", other: "", plus: "+", color: "blue", nation: "France", team: "Marci" },
    { name: "Alejandro Balde", img: "Balde", player_post: "D E F E N D E R", ovr: "83", p_tag: "LB", other: "", plus: "++", color: "blue", nation: "Spain", team: "Barcelona" },
    { name: "Nicolò Barella", img: "Barella", player_post: "M I D F I E L D E R", ovr: "87", p_tag: "CM", other: "", plus: "++", color: "red", nation: "Italy", team: "Inter" },
    { name: "Alessandro Bastoni", img: "Bastoni", player_post: "D E F E N D E R", ovr: "87", p_tag: "CB", other: "", plus: "++", color: "red", nation: "Italy", team: "Inter" },
    { name: "Karim Benzema", img: "Benzema", player_post: "F O R W A R D", ovr: "85", p_tag: "ST", other: "", plus: "++", color: "green", nation: "France", team: "AlEtehad" },
    { name: "Bruno Fernandes", img: "BFernandes", player_post: "M I D F I E L D E R", ovr: "87", p_tag: "CAM", other: "CM", plus: "++", color: "red", nation: "Portegal", team: "ManchesterUnited" },
    { name: "BRAHIM DÍAZ", img: "Brahim", player_post: "M I D F I E L D E R", ovr: "82", p_tag: "CM", other: "RM , CAM", plus: "++", color: "blue", nation: "Spain", team: "RMA" },
    { name: "Hakan Çalhanoğlu", img: "Calhanoglu", player_post: "M I D F I E L D E R", ovr: "86", p_tag: "CDM", other: "CM , CAM", plus: "++", color: "green", nation: "Turky", team: "Inter" },
    { name: "Eduardo Camavinga", img: "Camavinga", player_post: "M I D F I E L D E R", ovr: "83", p_tag: "CM", other: "RM , CAM", plus: "++", color: "blue", nation: "France", team: "RMA" },
    { name: "João Cancelo", img: "Cancelo", player_post: "D E F E N D E R", ovr: "84", p_tag: "LB", other: "", plus: "++", color: "green", nation: "Portegal", team: "Barcelona" },
    { name: "Daniel Carvajal", img: "Carvajal", player_post: "D E F E N D E R", ovr: "85", p_tag: "RB", other: "", plus: "++", color: "green", nation: "Spain", team: "RMA" },
    { name: "Marc Casadó", img: "Casado", player_post: "M I D F I E L D E R", ovr: "79", p_tag: "CDM", other: "CM", plus: "++", color: "gold", nation: "Spain", team: "Barcelona" },
    { name: "Carlos Casimiro", img: "Casemiro", player_post: "M I D F I E L D E R", ovr: "80", p_tag: "CDM", other: "CM", plus: "++", color: "blue", nation: "Brazil", team: "ManchesterUnited" },
    { name: "Edinson Cavani", img: "Cavani", player_post: "F O R W A R D", ovr: "76", p_tag: "ST", other: "", plus: "", color: "gold", nation: "urogoee", team: "BocaJ" },
    { name: "Federico Chiesa", img: "Chiesa", player_post: "F O R W A R D", ovr: "81", p_tag: "RW", other: "SS , CAM , RM", plus: "++", color: "blue", nation: "Italy", team: "Liverpool" },
    { name: "Kingsley Coman", img: "Coman", player_post: "F O R W A R D", ovr: "83", p_tag: "LW", other: "LM", plus: "++", color: "blue", nation: "France", team: "BayernMonich" },
    { name: "Diogo Costa", img: "Costa", player_post: "G O O L K E E P E R", ovr: "84", p_tag: "RW", other: "SS , CAM , RM", plus: "++", color: "green", nation: "Portegal", team: "Porto" },
]

let k = 0


// پیمایش لیست دوتا دوتا
for (let i = 0; i < player_info_lst.length; i += 2) {

    // ساخت باکس والد (برای هر دو آیتم)
    const boxes = document.createElement("div");
    boxes.setAttribute("class", "players_info");
    body.append(boxes);

    // پردازش دو آیتم فعلی
    const currentBatch = player_info_lst.slice(i, i + 2);

    for (j in currentBatch) {
        const info_box = document.createElement("div")
        info_box.setAttribute("class", "info_box")
        const player = document.createElement("div")
        player.setAttribute("class", "player")
        const player_img = document.createElement("div")
        player_img.setAttribute("class", "player_img")
        player_img.style.backgroundImage = `url(../images/${player_info_lst[k].img}.jpg)`
        const box2 = document.createElement("div")
        box2.setAttribute("class", "box2")
        const player_name = document.createElement("b")
        player_name.textContent = player_info_lst[k].name
        const logos = document.createElement("div")
        logos.setAttribute("class", "logos")
        const country = document.createElement("div")
        country.setAttribute("class", "country")
        country.style.backgroundImage = `url(../images/country/${player_info_lst[k].nation}.png)`
        const team = document.createElement("div")
        team.setAttribute("class", "team")
        team.style.backgroundImage = `url(../images/team/${player_info_lst[k].team}.svg.png)`
        const post = document.createElement("small")
        post.textContent = player_info_lst[k].player_post
        const box3 = document.createElement("div")
        box3.setAttribute("class", "box3")
        if (player_info_lst[k].color == "green") {
            box3.style.background = "linear-gradient(224deg, rgba(0, 255, 149, 1) 0%, rgba(33, 33, 33, 1) 100%)"
        } else if (player_info_lst[k].color == "blue") {
            box3.style.background = "linear-gradient(224deg, rgb(68, 0, 255) 0%, rgba(33, 33, 33, 1) 100%)"
        } else if (player_info_lst[k].color == "gold") {
            box3.style.background = "linear-gradient(224deg, rgb(255, 251, 0) 0%, rgb(31, 22, 19) 100%)"
        } else if (player_info_lst[k].color == "red") {
            box3.style.background = "linear-gradient(224deg, rgb(255, 0, 0) 0%, rgb(0, 98, 128) 100%)"
        }
        const ovr = document.createElement("span")
        ovr.textContent = player_info_lst[k].ovr
        const box4 = document.createElement("div")
        box4.setAttribute("class", "box4")
        const post_tag = document.createElement("div")
        post_tag.setAttribute("class", "post")
        const tag = document.createElement("span")
        tag.textContent = player_info_lst[k].p_tag
        const plus = document.createElement("b")
        plus.textContent = player_info_lst[k].plus
        const other_posts = document.createElement("div")
        other_posts.setAttribute("class", "other_posts")
        const other_posts_tag = document.createElement("span")
        other_posts_tag.textContent = player_info_lst[k].other


        boxes.append(info_box)
        info_box.append(player)
        player.append(player_img, box2, box3, box4)
        box2.append(player_name, logos, post)
        logos.append(country, team)
        box3.append(ovr)
        box4.append(post_tag, other_posts)
        post_tag.append(tag)
        tag.append(plus)
        other_posts.append(other_posts_tag)
        k++
    }
}







const ctx = document.getElementById('messiChart');

new Chart(ctx, {
    type: 'radar',
    data: {
        labels: ['PAC', 'SHO', 'PAS', 'DRI', 'DEF', 'PHY'],
        datasets: [{
            label: 'Lionel Messi Stats',
            data: [76, 84, 84, 89, 33, 64],
            backgroundColor: 'rgba(236, 15, 63, 0.48)',
            borderColor: 'rgba(255, 99, 132, 1)',
            borderWidth: 2,
            pointBackgroundColor: 'rgba(255, 99, 132, 1)',
            pointRadius: 4
        }]
    },
    options: {
        scales: {
            r: {
                suggestedMin: 0,
                suggestedMax: 100,
                angleLines: { color: '#ccc' },
                grid: { color: '#e4e4e4' },
                pointLabels: { font: { size: 14 } }
            }
        }
    }
});


















// const ctx = document.getElementById('myRadarChart').getContext('2d');
// new Chart(ctx, {
//     type: 'radar',
//     data: {
//         labels: ['Speed', 'Overal', 'Dribble', 'Shoot', 'Pass', 'Tackle', 'Deffense'],
//         datasets: [{
//             data: [86, 87, 76, 79, 90, 80, 68],
//             backgroundColor: 'rgba(0, 132, 255, 0.45)', // رنگ زرد تصویر
//             borderColor: '#3b5fff',
//         }]
//     }
// });




