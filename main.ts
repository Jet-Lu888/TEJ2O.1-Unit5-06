/* Copyright (c) 2020 MTHS All rights reserved
 *
 * Created by: Jet
 * Created on: Mar 2026
 * This program will rotate a servo motor to 0 degrees or 180 degrees.
*/

// creating variable
const servoNumber = robotbit.Servos.S1

// startup
basic.showIcon(IconNames.Happy)

// button a
input.onButtonPressed(Button.A, function () {
  robotbit.Servo(servoNumber, 0)
  basic.clearScreen()
  basic.showString("0")
  basic.showIcon(IconNames.SmallSquare)
  basic.clearScreen()
  basic.showIcon(IconNames.Happy)
})

// button b
input.onButtonPressed(Button.B, function () {
  robotbit.Servo(servoNumber, 180)
  basic.clearScreen()
  basic.showString("180")
  basic.showIcon(IconNames.SmallSquare)
  basic.clearScreen()
  basic.showIcon(IconNames.Happy)
})
