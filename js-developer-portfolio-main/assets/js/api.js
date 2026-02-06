
async function fetchProfileData() {
    const url = 'https://github.com/BlackError404.json';
    const response = await fetch(url)
    const profileData = await response.json()
    return profileData
}
