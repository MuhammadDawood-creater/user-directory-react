import { useState, useEffect } from "react";
function SkillCard({skillName, level}){
    return(
        <div>
            <h3>{skillName} </h3>
            <p>Level: {level}</p>
        </div>
    )
}
export  default SkillCard;
function SkillList() {
    const skills = [
        {id: 1, skillName: " HTML", level: " Advance"},
        {id: 2, skillName: " CSS", level: "Advance "},
        {id: 3,  skillName: "Javascript ", level: "Intermediate "},
        {id: 4, skillName: " Node js", level: " Beginner"},
        {id: 5, skillName: " Mongo DB", level: 0}
    ]
    return(
        <div>
        {skills.map((skill)=>(
            <SkillCard
            key = {skill.id}
            skillName = {skill.skillName}
            level = {skill.level}
             />
        ))}
    </div>
);
}