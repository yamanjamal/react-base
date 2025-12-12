const { REACT_APP_STORAGE_URL } = process.env;

export const makeFileUrl = (link: string): string => {
    return `${REACT_APP_STORAGE_URL}/${link}`
}