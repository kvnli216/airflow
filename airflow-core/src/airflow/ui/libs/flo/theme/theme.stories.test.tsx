/*!
 * Licensed to the Apache Software Foundation (ASF) under one
 * or more contributor license agreements.  See the NOTICE file
 * distributed with this work for additional information
 * regarding copyright ownership.  The ASF licenses this file
 * to you under the Apache License, Version 2.0 (the
 * "License"); you may not use this file except in compliance
 * with the License.  You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */
import { composeStories } from "@storybook/react-vite";
import { screen } from "@testing-library/react";
import { expect, it } from "vitest";

import { colors } from "./colors";
import { semanticColors } from "./semanticColors";
import * as stories from "./theme.stories";

const { CheckboxRecipe, Colors, DialogRecipe, SelectRecipe, SemanticColors, SwitchRecipe, TableRecipe } =
  composeStories(stories);

const countShades = () =>
  Object.values(colors).reduce((sum, scale) => sum + ("value" in scale ? 1 : Object.keys(scale).length), 0);

it("renders a swatch per raw color token", async () => {
  await Colors.run();
  expect(screen.getAllByTestId("swatch")).toHaveLength(countShades());
});

it("renders a swatch per semantic token", async () => {
  await SemanticColors.run();
  const total = Object.values(semanticColors).reduce((sum, tokens) => sum + Object.keys(tokens).length, 0);

  expect(screen.getAllByTestId("swatch")).toHaveLength(total);
});

it("renders the dialog triggers", async () => {
  await DialogRecipe.run();
  expect(screen.getByRole("button", { name: "Open cover" })).toBeInTheDocument();
});

it("renders checkboxes, selects, switches and tables", async () => {
  await CheckboxRecipe.run();
  expect(screen.getAllByRole("checkbox", { hidden: true })).toHaveLength(4);
  await SelectRecipe.run();
  expect(screen.getAllByRole("combobox")).toHaveLength(4);
  await SwitchRecipe.run();
  expect(screen.getAllByRole("checkbox", { hidden: true }).length).toBeGreaterThan(0);
  await TableRecipe.run();
  expect(screen.getAllByRole("table")).toHaveLength(4);
});
