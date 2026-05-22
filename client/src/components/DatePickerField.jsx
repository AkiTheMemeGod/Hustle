import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

export const DatePickerField = ({ selected, onChange, placeholder = 'Select date', isClearable }) => (
  <DatePicker
    selected={selected ? new Date(selected) : null}
    onChange={(date) => onChange(date)}
    dateFormat="dd MMM yyyy"
    placeholderText={placeholder}
    isClearable={isClearable}
    className="w-full"
    wrapperClassName="w-full"
  />
);
