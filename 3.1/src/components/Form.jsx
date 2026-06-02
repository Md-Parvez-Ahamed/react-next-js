import useFormInput from "../hook/useFormInput";

const Form = () => {
  const firstNameProprs = useFormInput("Mary");
  const lastNameProprs = useFormInput("Gold");
  return (
    <div>
      <label>
        First Name :
        <input
          type="text"
          value={firstNameProprs.value}
          onChange={firstNameProprs.onChange}
        />
      </label>
      <label>
        Last Name :
        <input
          type="text"
          value={lastNameProprs.value}
          onChange={lastNameProprs.onChange}
        />
      </label>
      <p>
        <b>
          Good Mornog ,{firstNameProprs.value}
          {lastNameProprs.value}
        </b>
      </p>
    </div>
  );
};

export default Form;
