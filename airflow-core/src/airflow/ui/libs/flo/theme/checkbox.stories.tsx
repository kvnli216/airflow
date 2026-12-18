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
import { Checkbox as ChakraCheckbox, Flex } from "@chakra-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta: Meta = {
  title: "Components/Forms/Checkbox",
};

export default meta;

type Story = StoryObj;

const sizes = ["sm", "md", "lg"] as const;

export const Checkbox: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "Slot recipe `checkbox`: default size is `sm` and the root uses the `brand` color palette. Use `Checkbox` for independent on/off choices; for a single setting that applies immediately, see Switch.",
      },
    },
  },
  render: () => (
    <Flex direction="column" gap={3}>
      <ChakraCheckbox.Root>
        <ChakraCheckbox.HiddenInput />
        <ChakraCheckbox.Control />
        <ChakraCheckbox.Label>default</ChakraCheckbox.Label>
      </ChakraCheckbox.Root>
      {sizes.map((size) => (
        <ChakraCheckbox.Root key={size} size={size}>
          <ChakraCheckbox.HiddenInput />
          <ChakraCheckbox.Control />
          <ChakraCheckbox.Label>{size}</ChakraCheckbox.Label>
        </ChakraCheckbox.Root>
      ))}
    </Flex>
  ),
};
