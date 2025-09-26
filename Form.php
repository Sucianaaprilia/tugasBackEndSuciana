<?php
class Form {
    private $action;
    private $method;

    public function __construct($action, $method = "POST") {
        $this->action = $action;
        $this->method = $method;
        echo "<form action='{$this->action}' method='{$this->method}' enctype='multipart/form-data'>";
    }

    public function inputText($name, $label) {
        echo "<label>{$label}</label><br>";
        echo "<input type='text' name='{$name}' required><br><br>";
    }

    public function inputPassword($name, $label) {
        echo "<label>{$label}</label><br>";
        echo "<input type='password' name='{$name}' required><br><br>";
    }

    public function inputRadio($name, $label, $options = []) {
        echo "<label>{$label}</label><br>";
        foreach ($options as $val => $text) {
            echo "<input type='radio' name='{$name}' value='{$val}'> {$text} ";
        }
        echo "<br><br>";
    }

    public function inputCheckbox($name, $label, $options = []) {
        echo "<label>{$label}</label><br>";
        foreach ($options as $val => $text) {
            echo "<input type='checkbox' name='{$name}[]' value='{$val}'> {$text} ";
        }
        echo "<br><br>";
    }

    public function inputSelect($name, $label, $options = []) {
        echo "<label>{$label}</label><br>";
        echo "<select name='{$name}'>";
        foreach ($options as $val => $text) {
            echo "<option value='{$val}'>{$text}</option>";
        }
        echo "</select><br><br>";
    }

    public function inputTextarea($name, $label) {
        echo "<label>{$label}</label><br>";
        echo "<textarea name='{$name}' rows='4' cols='40'></textarea><br><br>";
    }

    public function submit($label) {
        echo "<button type='submit'>{$label}</button>";
    }

    public function close() {
        echo "</form>";
    }
}
?>
