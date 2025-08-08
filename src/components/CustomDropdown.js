import { useState } from 'react';
import DropDownPicker from 'react-native-dropdown-picker';

const CustomDropdown = (props) => {
    const { value, setValue, items, setItems, zIndex = 1, onSelectItem = (_) => {} } = props;
    const [open, setOpen] = useState(false);

    return (
        <DropDownPicker
            zIndex={zIndex}
            open={open}
            value={value}
            items={items}
            setOpen={setOpen}
            setValue={setValue}
            setItems={setItems}
            placeholder="Select Yes or No"
            listMode="SCROLLVIEW"
            containerStyle={{ marginVertical: 10 }}
            dropDownContainerStyle={{ width: "95%", marginHorizontal: 10 }}
            style={{ width: "95%", marginHorizontal: 10 }}
            // Call onChangeValue when an item is selected
            onSelectItem={onSelectItem}
        />
    );
};

export default CustomDropdown;
