function Title(props) {
    return (
        <h1 {...props} className="text-3xl font-bold  text-center text-slate-100">
            {props.children}
        </h1>
    );
}

export default Title;