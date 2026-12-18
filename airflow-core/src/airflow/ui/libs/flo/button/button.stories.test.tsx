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

import * as stories from "./button.stories";

const {
  AllVariants,
  Destructive,
  Disabled,
  Ghost,
  Group,
  Link,
  Loading,
  Primary,
  Secondary,
  Sizes,
  WithIcon,
} = composeStories(stories);

it.each([
  ["Primary", Primary, "Button"],
  ["Secondary", Secondary, "Button"],
  ["Destructive", Destructive, "Delete"],
  ["Ghost", Ghost, "Button"],
  ["Link", Link, "Button"],
  ["WithIcon", WithIcon, "Trigger"],
] as const)("renders %s", async (_name, story, label) => {
  await story.run();
  expect(screen.getByRole("button", { name: label })).toBeInTheDocument();
});

it("renders every variant and size", async () => {
  await AllVariants.run();
  expect(screen.getAllByRole("button")).toHaveLength(5);
  document.body.innerHTML = "";
  await Sizes.run();
  expect(screen.getAllByRole("button")).toHaveLength(7);
});

it("disables every variant", async () => {
  await Disabled.run();
  const buttons = screen.getAllByRole("button");

  expect(buttons).toHaveLength(5);
  buttons.forEach((button) => expect(button).toBeDisabled());
});

it("disables a loading button and shows its loading text", async () => {
  await Loading.run();
  expect(screen.getByRole("button", { name: /Saving/u })).toBeDisabled();
});

it("renders the group's buttons", async () => {
  await Group.run();
  expect(screen.getByRole("button", { name: "Expand" })).toBeInTheDocument();
  expect(screen.getByRole("button", { name: "Collapse" })).toBeInTheDocument();
});
