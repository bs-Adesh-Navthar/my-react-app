import styled from "styled-components"

// Styled components style
// Method 1:
// const Heading = styled.h1`
//     color:black;
//     background-color:#ccc;
//     margin:1rem;
//     border: 1px solid black;
//     border-radius:10px;
//     padding: 1rem;`

// Method 2:
const Heading = styled.h1({
    color: "black",
    backgroundColor: "#ccc",
    margin: "1rem",
    border: "1px solid black",
    borderRadius: "10px",
    padding: "1rem"
})

const StyledComponents = () => {
    return (
        <div>
            <p className="m-5">Style component</p>
            <Heading>Hello Heading 1</Heading>
            <Heading>Hello Heading 2</Heading>
            <Heading>Hello Heading 3</Heading>
            <Heading>Hello Heading 4</Heading>
        </div>
    )
}

export default StyledComponents
