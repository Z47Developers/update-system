const version = "1.0.1-beta"

async function getLastVersion() {
    const response = await fetch("https://raw.githubusercontent.com/Z47Developers/update-system/refs/heads/main/version.json")

    if (!response.ok) {
        throw new Error(`Gagal mengambil versi: ${response.status} ${response.statusText}`)
    }

    const data = await response.json()
    return data.version
}

exports.version = version
exports.getLastVersion = getLastVersion

getLastVersion()
    .then(lastVersion => {
        exports.last_version = lastVersion
        console.log(lastVersion)
    })
    .catch(error => {
        console.error(error.message)
    })
