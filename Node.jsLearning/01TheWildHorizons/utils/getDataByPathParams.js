export function getDataByPathPara (data, locationType, locationName){

    return data.filter((destination) => {
        return destination[locationType].toLowerCase() === locationName.toLowerCase()
    })
    
}