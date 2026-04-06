const users = [
  {
    fullName: "Elena Rodriguez",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    profession: "Frontend Developer",
    skills: ["React", "TypeScript", "Tailwind CSS"]
  },
  {
    fullName: "Marcus Chen",
    image: "https://images.unsplash.com/photo-1552234994-66ba234fd567?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8cG90cmFpdHxlbnwwfHwwfHx8MA%3D%3D",
    profession: "UI/UX Designer",
    skills: ["Figma", "Adobe XD", "Prototyping"]
  },
  {
    fullName: "Sarah Jenkins",
    image: "https://images.unsplash.com/photo-1531384441138-2736e62e0919?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8cG90cmFpdHxlbnwwfHwwfHx8MA%3D%3D",
    profession: "Backend Engineer",
    skills: ["Node.js", "MongoDB", "Python"]
  },
  {
    fullName: "David Okafor",
    image: "https://images.unsplash.com/photo-1566753323558-f4e0952af115?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fHBvdHJhaXR8ZW58MHx8MHx8fDA%3D",
    profession: "Data Analyst",
    skills: ["SQL", "Tableau", "Statistical Modeling"]
  },
  {
    fullName: "Emmly jackson",
    image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHBvdHJhaXR8ZW58MHx8MHx8fDA%3D",
    profession: "Digital Marke",
    skills: ["SQL", "Tableau", "Statistical Modeling"]
  }
];

let sum = '';
users.forEach((elem)=>{
    sum += ` <div class="card">
            <img src="${elem.image}"" srcset="">
            <h3>${elem.fullName}</h3>
            <h4>${elem.profession}</h4>
            <p>${elem.skills}</p>
        </div>`
})
var main = document.querySelector('main');

main.innerHTML = sum;
