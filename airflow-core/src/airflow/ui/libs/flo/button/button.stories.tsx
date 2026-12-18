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
import { defaultConfig, HStack } from "@chakra-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { LuPlay } from "react-icons/lu";

import { Button, ButtonGroup, type ButtonProps, type ButtonVariant } from "./index";

const variants: Array<ButtonVariant> = ["primary", "secondary", "destructive", "ghost", "link"];
// Read from Chakra's recipe, which Flo's button recipe keeps, so a size added upstream shows up here.
const sizes = Object.keys(defaultConfig.theme?.recipes?.button?.variants?.size ?? {}) as Array<
  Extract<ButtonProps["size"], string>
>;

const meta: Meta<typeof Button> = {
  args: { children: "Button", size: "sm", variant: "primary" },
  argTypes: {
    size: { control: "select", options: sizes },
    variant: { control: "select", options: variants },
  },
  component: Button,
  parameters: {
    docs: {
      description: {
        component:
          "Five variants, one per job a button does: primary, secondary, ghost, link and destructive. Each draws in brand, or danger for destructive, so Button takes no `colorPalette`. A button that needs a look outside these five imports Chakra's Button directly, with an `oxlint-disable-next-line airflow/flo-boundary` comment that says why.",
      },
    },
  },
  title: "Components/Actions/Button",
};

export default meta;

type Story = StoryObj<typeof Button>;

const note = (text: string) => ({ docs: { description: { story: text } } });

export const Primary: Story = {
  args: { variant: "primary" },
  parameters: note(
    "The main action of a view, and the default. Use one per view. Don't use it for a delete confirm (destructive) or for a second action beside it (secondary).",
  ),
};

export const Secondary: Story = {
  args: { variant: "secondary" },
  parameters: note(
    "Any other action: filters, clearing, choosing between options in a modal. Don't use it when the action is the main one in the view.",
  ),
};

export const Destructive: Story = {
  args: { children: "Delete", variant: "destructive" },
  parameters: note(
    "The confirm of a delete, such as the button in a delete dialog. Don't use it for the button that opens the dialog, or for actions that can be undone.",
  ),
};

export const Ghost: Story = {
  args: { variant: "ghost" },
  parameters: note(
    "A quiet action in dense content: a row, card, list or popover. Don't use it for the main action of a view, where it is easy to miss.",
  ),
};

export const Link: Story = {
  args: { variant: "link" },
  parameters: note(
    "An action that reads as text, such as a count or label inside a sentence or cell that opens something. Don't use it for buttons that stand alone as actions.",
  ),
};

export const AllVariants: Story = {
  parameters: note("The five variants at the default size, side by side."),
  render: (args) => (
    <HStack gap={3} wrap="wrap">
      {variants.map((variant) => (
        <Button key={variant} {...args} variant={variant}>
          {variant}
        </Button>
      ))}
    </HStack>
  ),
};

export const Sizes: Story = {
  parameters: note("Every size in Chakra's button recipe. Flo's default is `sm`."),
  render: (args) => (
    <HStack gap={3} wrap="wrap">
      {sizes.map((size) => (
        <Button key={size} {...args} size={size}>
          {size}
        </Button>
      ))}
    </HStack>
  ),
};

export const Disabled: Story = {
  args: { disabled: true },
  parameters: note(
    "Disabled drops the click and dims the button, in every variant. Say why in nearby text or a tooltip when it isn't obvious.",
  ),
  render: (args) => (
    <HStack gap={3} wrap="wrap">
      {variants.map((variant) => (
        <Button key={variant} {...args} variant={variant}>
          {variant}
        </Button>
      ))}
    </HStack>
  ),
};

export const Loading: Story = {
  args: { children: "Save", loading: true, loadingText: "Saving" },
  parameters: note(
    "Use while the action the button started is still running. Chakra disables the button and shows the spinner with the loading text.",
  ),
};

export const WithIcon: Story = {
  args: { children: "Trigger" },
  parameters: note(
    "Put a leading icon before the label for actions an icon makes quicker to find. Icons come from react-icons.",
  ),
  render: (args) => (
    <Button {...args}>
      <LuPlay /> {args.children}
    </Button>
  ),
};

export const Group: Story = {
  args: { variant: "secondary" },
  parameters: note(
    "ButtonGroup passes `variant` and `size` to its buttons. `attached` joins them into one control.",
  ),
  render: (args) => (
    <ButtonGroup attached size={args.size} variant={args.variant}>
      {["Expand", "Collapse"].map((label) => (
        <Button key={label}>{label}</Button>
      ))}
    </ButtonGroup>
  ),
};
