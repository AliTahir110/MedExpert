export const AppFonts = {
    poppinsBold: "Poppins-Bold",
    poppinsMedium: "Poppins-Light",
    poppinsLight: "Poppins-Medium",
    poppinsRegular: "Poppins-Regular",
    poppinsSemiBold: "Poppins-SemiBold",
    poppinsThin: "Poppins-Thin",
}

export const Theme = {
    black: '#000000',
    white: '#ffffff',
    primaryColor: "#024391",
    grey:'#333',
    red: '#FF0000',
    borderColor: '#00000030'
}


export const convertToBool = val =>{
    return val === "yes" ? 1 : val === "no" ? 0 : val
}