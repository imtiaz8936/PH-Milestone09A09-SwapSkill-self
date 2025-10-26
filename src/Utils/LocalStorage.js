
export const loadBookedSkills = () => {
    try {
        const data = localStorage.getItem('skills')
        return data ? JSON.parse(data) : []
    } catch (err) {
        console.log(err)
        return []
    }
}

export const bookSkill = (skill) => {
    const bookedSkills = loadBookedSkills()

    try {
        const updatedBookedList = [...bookedSkills, skill]
        localStorage.setItem('skills', JSON.stringify(updatedBookedList))
    } catch (err) {
        console.log(err)
    }
}

export const unBookSkill = id => {
    const bookedSkills = loadBookedSkills()
    try {
        const updatedBookedList = bookedSkills.filter(sk => sk.skillId !== id)
        localStorage.setItem('skills', JSON.stringify(updatedBookedList))
    } catch (err) {
        console.log(err)
    }
}