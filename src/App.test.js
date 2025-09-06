import { Provider } from "react-redux";
import filterStore from "./store";
import App from "./App";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { setProducts } from "./reducer";

function renderWithRedux(component){
  return render(<Provider store={filterStore}> {component}</Provider>)
}

describe('Search Functionality test',()=>{
  it('positive testcase',()=>{
    renderWithRedux(<App />);
    expect(screen.getByText(/Search/i)).toBeInTheDocument();
    expect(screen.getByRole("textbox")).toBeInTheDocument();
  })

  it('fireEvent in input textbox',async()=>{
    renderWithRedux(<App />);
    let textBox_input = screen.getByRole("textbox");
    fireEvent.change(textBox_input,{
      target :{
        value : "eggs"
      }
    })
    expect(filterStore.getState().filter.text).toBe('eggs');
    
    await waitFor(()=>{
      const productName = screen.getAllByText(/^eggs$/i)
      expect(productName.length).toBe(2);
    })

  })



})

