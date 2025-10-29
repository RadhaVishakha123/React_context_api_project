import useTheme from "../../Context/Theme"
export default function Theme(){
    const {thememode,darktheme,lighttheme}=useTheme()
    const ThemeChnage=(e)=>{
        const currenttheme= e.currentTarget.checked;
        if(currenttheme){
            darktheme()
        }
        else{
            lighttheme()
        }

    }
    return(
        <>
        
        
        <input type="checkbox" value="" onChange={ThemeChnage} checked={thememode==="dark"}></input>

        </>
    )
}