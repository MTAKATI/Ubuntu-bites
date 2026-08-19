import classes from './image-picker.module.css';


function ImagePicker({label, name}){
    return (
        <>
            <div className={classes.picker}>
                <label htmlFor="image">{label}</label>
            </div>
            <div className={classes.controls}>
                <input type="file" id="image" accept="image/png, image/jpeg" name={name} />
            </div>
        </>
    );
}

export default ImagePicker;
