import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import React from "react";
import {
  InputNumber,
  Modal,
  Select,
  Tag,
  Tooltip,
  Upload,
} from "../src/lib/antdShim";

describe("antdShim edge cases", () => {
  it("Modal renders nothing when open is false", () => {
    const { container } = render(<Modal open={false} title="t">body</Modal>);
    expect(container.textContent).toBe("");
  });

  it("Modal renders title, body and buttons when open", () => {
    const onOk = vi.fn();
    const onCancel = vi.fn();
    render(
      <Modal open title="عنوان" onOk={onOk} onCancel={onCancel}>
        محتوا
      </Modal>,
    );
    expect(screen.getByText("عنوان")).toBeTruthy();
    expect(screen.getByText("محتوا")).toBeTruthy();
    fireEvent.click(screen.getByText("تأیید"));
    expect(onOk).toHaveBeenCalled();
    fireEvent.click(screen.getByText("انصراف"));
    expect(onCancel).toHaveBeenCalled();
  });

  it("Modal hides buttons when footer is null", () => {
    render(<Modal open footer={null}>x</Modal>);
    expect(screen.queryByText("تأیید")).toBeNull();
    expect(screen.queryByText("انصراف")).toBeNull();
  });

  it("Select renders options and returns the chosen value", () => {
    const onChange = vi.fn();
    render(
      <Select
        value={2}
        onChange={onChange}
        options={[
          { value: 1, label: "یک" },
          { value: 2, label: "دو" },
        ]}
      />,
    );
    expect(screen.getByText("یک")).toBeTruthy();
    const select = screen.getByRole("combobox") as HTMLSelectElement;
    fireEvent.change(select, { target: { value: "1" } });
    expect(onChange).toHaveBeenCalledWith(1);
  });

  it("Select supports child option elements", () => {
    const onChange = vi.fn();
    render(
      <Select onChange={onChange}>
        <option value="a">الف</option>
        <option value="b">ب</option>
      </Select>,
    );
    const select = screen.getByRole("combobox") as HTMLSelectElement;
    fireEvent.change(select, { target: { value: "b" } });
    expect(onChange).toHaveBeenCalledWith("b");
  });

  it("InputNumber calls onChange(null) on empty input", () => {
    const onChange = vi.fn();
    render(<InputNumber value={5} onChange={onChange} />);
    const input = screen.getByRole("spinbutton") as HTMLInputElement;
    fireEvent.change(input, { target: { value: "" } });
    expect(onChange).toHaveBeenCalledWith(null);
  });

  it("InputNumber honors stringMode", () => {
    const onChange = vi.fn();
    render(<InputNumber stringMode value="0012" onChange={onChange} />);
    const input = screen.getByRole("spinbutton") as HTMLInputElement;
    fireEvent.change(input, { target: { value: "0099" } });
    expect(onChange).toHaveBeenCalledWith("0099");
  });

  it("InputNumber calls onChange with a number otherwise", () => {
    const onChange = vi.fn();
    render(<InputNumber value={1} onChange={onChange} />);
    const input = screen.getByRole("spinbutton") as HTMLInputElement;
    fireEvent.change(input, { target: { value: "42" } });
    expect(onChange).toHaveBeenCalledWith(42);
  });

  it("Upload calls beforeUpload and resets the input", () => {
    const beforeUpload = vi.fn(() => false);
    render(
      <Upload beforeUpload={beforeUpload} accept="image/png">
        <button type="button">pick</button>
      </Upload>,
    );
    const input = document.querySelector('input[type="file"]') as HTMLInputElement;
    const file = new File(["x"], "a.png", { type: "image/png" });
    fireEvent.change(input, { target: { files: [file] } });
    expect(beforeUpload).toHaveBeenCalledWith(file);
    expect(input.value).toBe("");
  });

  it("Tag applies color via inline style", () => {
    render(<Tag color="#ff0000">t</Tag>);
    const el = screen.getByText("t") as HTMLElement;
    expect(el.style.backgroundColor).toBe("rgb(255, 0, 0)");
  });

  it("Tooltip renders its title content", () => {
    render(<Tooltip title="راهنما">child</Tooltip>);
    expect(screen.getByText("child")).toBeTruthy();
    expect(screen.getByText("راهنما")).toBeTruthy();
  });
});
