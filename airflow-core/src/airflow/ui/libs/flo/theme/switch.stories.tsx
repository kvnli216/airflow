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
import { Flex, Switch as ChakraSwitch } from "@chakra-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta: Meta = {
  title: "Components/Forms/Switch",
};

export default meta;

type Story = StoryObj;

const sizes = ["sm", "md", "lg"] as const;

export const Switch: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "Slot recipe `switch`: default size is `sm`, and the control gets an inset 1px outline (`gray.400` light, `gray.500` dark) so the off state stays visible. Use `Switch` for a setting that takes effect immediately; use Checkbox when the choice is submitted with a form.",
      },
    },
  },
  render: () => (
    <Flex direction="column" gap={3}>
      <ChakraSwitch.Root>
        <ChakraSwitch.HiddenInput />
        <ChakraSwitch.Control />
        <ChakraSwitch.Label>default</ChakraSwitch.Label>
      </ChakraSwitch.Root>
      {sizes.map((size) => (
        <ChakraSwitch.Root key={size} size={size}>
          <ChakraSwitch.HiddenInput />
          <ChakraSwitch.Control />
          <ChakraSwitch.Label>{size}</ChakraSwitch.Label>
        </ChakraSwitch.Root>
      ))}
    </Flex>
  ),
};
