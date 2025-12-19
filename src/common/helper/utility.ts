export function validatePage(page: number){
    if(page < 1) page = 1
    return page;
}

export function validateLimit(limit: number){
    if(limit < 1) limit = 50;
    if(limit > 50) limit = 50;
    return limit;
}